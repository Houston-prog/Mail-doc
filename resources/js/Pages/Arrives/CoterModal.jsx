import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function CoterModal({ show, onClose, courrier }) {
    const { data, setData, put, processing, errors, reset } = useForm({
        instructions: '',
        direction: '',
    });

    useEffect(() => {
        if (courrier) {
            setData({
                instructions: courrier.instructions || '',
                direction: courrier.direction || '',
            });
        }
    }, [courrier]);

    const submit = (e) => {
        e.preventDefault();
        put(route('arrive.coter', courrier.id), {
            onSuccess: () => {
                onClose();
                reset();
            },
        });
    };

    return (
        <Modal show={show} onClose={onClose}>
            <form onSubmit={submit} className="p-6">
                <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                    Coter le courrier : <span className="font-bold">{courrier?.objet}</span>
                </h2>

                {/* Display Courrier Details (Non-editable) */}
                {courrier && (
                    <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-2">
                        <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-4">Détails du Courrier</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <InputLabel value="Objet" />
                                <TextInput
                                    className="mt-1 block w-full"
                                    value={courrier.objet}
                                    readOnly
                                />
                            </div>
                            <div>
                                <InputLabel value="Expéditeur" />
                                <TextInput
                                    className="mt-1 block w-full"
                                    value={courrier.expediteur}
                                    readOnly
                                />
                            </div>
                            <div>
                                <InputLabel value="Date d'arrivée" />
                                <TextInput
                                    type="date"
                                    className="mt-1 block w-full"
                                    value={courrier.date_arriver}
                                    readOnly
                                />
                            </div>
                            <div>
                                <InputLabel value="Type de courrier" />
                                <TextInput
                                    className="mt-1 block w-full"
                                    value={courrier.type_courrier}
                                    readOnly
                                />
                            </div>
                            {courrier.matricule && (
                                <div>
                                    <InputLabel value="Matricule" />
                                    <TextInput
                                        className="mt-1 block w-full"
                                        value={courrier.matricule}
                                        readOnly
                                    />
                                </div>
                            )}
                            {courrier.nom && (
                                <div>
                                    <InputLabel value="Nom et Prénom" />
                                    <TextInput
                                        className="mt-1 block w-full"
                                        value={courrier.nom}
                                        readOnly
                                    />
                                </div>
                            )}
                            {courrier.origine && (
                                <div>
                                    <InputLabel value="Origine" />
                                    <TextInput
                                        className="mt-1 block w-full"
                                        value={courrier.origine}
                                        readOnly
                                    />
                                </div>
                            )}
                            {courrier.sygesca && (
                                <div>
                                    <InputLabel value="SYGESCA" />
                                    <TextInput
                                        className="mt-1 block w-full"
                                        value={courrier.sygesca}
                                        readOnly
                                    />
                                </div>
                            )}
                            {courrier.pieces && (
                                <div className="md:col-span-2">
                                    <InputLabel value="Pièces jointes (Note)" />
                                    <TextInput
                                        className="mt-1 block w-full"
                                        value={courrier.pieces}
                                        readOnly
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                )}

                <div className="mt-6">
                    <InputLabel htmlFor="direction" value="Service" />
                    <TextInput
                        id="direction"
                        type="text"
                        className="mt-1 block w-full"
                        value={data.direction}
                        onChange={(e) => setData('direction', e.target.value)}
                        placeholder="Entrez le service pour la cotation..."
                    />
                    <InputError message={errors.direction} className="mt-2" />
                </div>

                <div className="mt-6">
                    <InputLabel htmlFor="instructions" value="Instructions / Annotations" />
                    <textarea
                        id="instructions"
                        className="mt-1 block w-full border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                        rows="2"
                        value={data.instructions}
                        onChange={(e) => setData('instructions', e.target.value)}
                        placeholder="Saisissez les instructions pour ce courrier..."
                    ></textarea>
                    <InputError message={errors.instructions} className="mt-2" />
                </div>

                <div className="mt-6 flex justify-end">
                    <SecondaryButton onClick={onClose}>Annuler</SecondaryButton>
                    <PrimaryButton className="ms-3" disabled={processing}>
                        Valider la cotation
                    </PrimaryButton>
                </div>
            </form>
        </Modal>
    );
}
