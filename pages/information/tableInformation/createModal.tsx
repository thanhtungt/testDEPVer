'use client'
import { useState } from 'react';
import { Button, Label, Modal, TextInput, Textarea } from "flowbite-react";
import { toast } from 'react-toastify';
import { mutate } from "swr";
import axios from "axios";

interface IProps {
    readonly showModalCreate: boolean;
    readonly setShowModalCreate: (value: boolean) => void;
}

function CreateModal(props: IProps) {

    const { showModalCreate, setShowModalCreate } = props;

    const [skillSets, setSkillSets] = useState<string>("");
    const [project, setProject] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [teamSize, setTeamSize] = useState<string>("");
    const [responsibilities, setResponsibilities] = useState<string>("");
    const [futured, setFutured] = useState<string>("");
    const [valution, setValution] = useState<string>("");

    const handleSubmit = () => {


        try {

            axios
                .post(
                    'https://biddingpost-001-site4.btempurl.com/api/ProjectAPI/CreateProject',
                    {
                        "Tag": skillSets,
                        "DivisionID": 1,
                        "Name": project,
                        "Description": description,
                        "TeamSize": teamSize,
                        "Responsibilities": responsibilities,
                        "Futured": futured,
                        "Valution": valution
                    }
                )
                .then((response) => {

                    console.log(response)
                    if (response) {
                        toast.success("Create new blogs succeed !");
                        handleCloseModal();
                        mutate("https://mbi.sapotacorp.vn/api/ProjectAPI/GetAllProjects")
                    }
                })

                .catch((error) => {
                    console.log("Error:", error)
                })
        } catch (error) {
            console.log(">> error: ", error)
        }

    }

    const handleCloseModal = () => {
        setSkillSets("");
        setProject("");
        setDescription("");
        setTeamSize("");
        setResponsibilities("");
        setFutured("");
        setValution("");
        setShowModalCreate(false);
    }

    return (
        <Modal show={showModalCreate} onClose={handleCloseModal}>
            <Modal.Header>Add New Information</Modal.Header>
            <Modal.Body>
                <div className="space-y-6">
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="skillSets" value="Skill Sets" />
                        </div>
                        <TextInput
                            id="skillSets"
                            type="text"
                            placeholder="Skill Sets..."
                            required
                            value={skillSets}
                            onChange={(e) => setSkillSets(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="project" value="Project" />
                        </div>
                        <TextInput
                            id="project"
                            type="text"
                            placeholder="Project..."
                            required
                            value={project}
                            onChange={(e) => setProject(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="description" value="Description" />
                        </div>
                        <TextInput
                            id="description"
                            type="text"
                            placeholder="Description..."
                            required
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="teamSize" value="TeamSize" />
                        </div>
                        <TextInput
                            id="teamSize"
                            type="text"
                            placeholder="TeamSize..."
                            required
                            value={teamSize}
                            onChange={(e) => setTeamSize(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="responsibilities" value="Responsibilities" />
                        </div>
                        <Textarea
                            id="responsibilities"
                            placeholder="Responsibilities..."
                            required
                            rows={4}
                            value={responsibilities}
                            onChange={(e) => setResponsibilities(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="futured" value="Futured" />
                        </div>
                        <TextInput
                            id="futured"
                            type="text"
                            placeholder="Futured..."
                            required
                            value={futured}
                            onChange={(e) => setFutured(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="valution" value="Valution" />
                        </div>
                        <TextInput
                            id="valution"
                            type="text"
                            placeholder="Valution..."
                            required
                            value={valution}
                            onChange={(e) => setValution(e.target.value)}
                        />
                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer>
                <Button color="gray" onClick={handleCloseModal}>
                    Close
                </Button>
                <Button onClick={handleSubmit}>Save</Button>
            </Modal.Footer>
        </Modal>
    );
}

export default CreateModal;