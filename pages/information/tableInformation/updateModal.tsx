'use client'
import { useEffect, useState } from 'react';
import { Button, Label, Modal, TextInput, Textarea } from "flowbite-react";
import { toast } from 'react-toastify';
import { mutate } from "swr";
import { IBlog } from '@/types/backend';
import axios from "axios";

interface IProps {
    readonly showModalUpdate: boolean;
    readonly setShowModalUpdate: (value: boolean) => void;
    readonly blog: IBlog | null;
    readonly setBlog: (value: IBlog | null) => void;
}

function UpdateModal(props: IProps) {

    const { showModalUpdate, setShowModalUpdate, blog, setBlog } = props;

    const [id, setId] = useState<number>(0);
    const [skillSets, setSkillSets] = useState<string>("");
    const [project, setProject] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [teamSize, setTeamSize] = useState<string>("");
    const [responsibilities, setResponsibilities] = useState<string>("");
    const [futured, setFutured] = useState<string>("");
    const [valution, setValution] = useState<string>("");


    useEffect(() => {
        if (blog?.ID) {
            setId(blog.ID)
            setSkillSets(blog.Tag)
            setProject(blog.Name)
            setDescription(blog.Description)
            setTeamSize(blog.TeamSize)
            setResponsibilities(blog.Responsibilities)
            setFutured(blog.Futured)
            setValution(blog.Valution)
        }
    }, [blog])

    const handleSubmit = () => {

        try {

            axios.put(
                "https://biddingpost-001-site4.btempurl.com/api/ProjectAPI/UpdateProject",
                {
                    "ID": id,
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
                    if (response) {
                        toast.success("Update new project succeed !");
                        handleCloseModal();
                        mutate("https://mbi.sapotacorp.vn/api/ProjectAPI/GetAllProjects")
                    }
                })

                .catch((error) => {
                    console.log("Error:", error)
                })
        } catch (error) {
            console.log(error)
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
        setBlog(null);
        setShowModalUpdate(false);
    }

    return (

        <Modal
            show={showModalUpdate}
            onClose={() => handleCloseModal()}
        >
            <Modal.Header >
                Update A Blog
            </Modal.Header>
            <Modal.Body>
                <div className="space-y-6">
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="text" value="Id" />
                        </div>
                        <TextInput id="text" type="text" placeholder="ID..." required
                            value={id}
                            disabled
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="text" value="Skill Sets" />
                        </div>
                        <TextInput id="text" type="text" placeholder="Skill Tets..." required
                            value={skillSets}
                            onChange={(e) => setSkillSets(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="text" value="Project" />
                        </div>
                        <TextInput id="text" type="text" placeholder="Project..." required
                            value={project}
                            onChange={(e) => setProject(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="text" value="Description" />
                        </div>
                        <TextInput id="text" type="text" placeholder="Description..." required
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="text" value="TeamSize" />
                        </div>
                        <TextInput id="text" type="text" placeholder="TeamSize..." required
                            value={teamSize}
                            onChange={(e) => setTeamSize(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="text" value="Responsibilities" />
                        </div>
                        <Textarea id="text" placeholder="Responsibilities..." required rows={4}
                            value={responsibilities}
                            onChange={(e) => setResponsibilities(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="text" value="Futured" />
                        </div>
                        <TextInput id="text" type="text" placeholder="Futured..." required
                            value={futured}
                            onChange={(e) => setFutured(e.target.value)}
                        />
                        <div className="mb-2 block">
                            <Label htmlFor="text" value="Valution" />
                        </div>
                        <TextInput id="text" type="text" placeholder="Valution..." required
                            value={valution}
                            onChange={(e) => setValution(e.target.value)}
                        />
                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer>
                <Button color="gray" onClick={() => handleCloseModal()}>
                    Close
                </Button>
                <Button onClick={handleSubmit}>Update</Button>
            </Modal.Footer>
        </Modal>

    );
}

export default UpdateModal;