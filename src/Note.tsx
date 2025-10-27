import { Row, Col, Stack, Badge, Button, Dropdown } from "react-bootstrap";
import { useNote } from "./NoteLayout";
import { Link, useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { downloadNote, downloadFormats } from "./utils/downloadUtils";

type NoteProps = {
    onDelete: (id: string) => void
}

export function Note({onDelete}: NoteProps){
    const note = useNote()
    const navigate = useNavigate()

    return <>
        <Row className="align-items-center mb-4">
            <Col>
            <h1>{note.title}</h1>
            {note.tags.length > 0 && (
                <Stack gap={1} direction="horizontal" className="flex-warp">
                        {note.tags.map(tag => (
                            <Badge key={tag.id} className="text-truncate">{tag.label}</Badge>
                        ))}
                </Stack>
            )}
            </Col>
            <Col xs="auto">
                    <Stack gap={2} direction="horizontal">
                        <Dropdown>
                            <Dropdown.Toggle variant="primary" id="download-dropdown">
                                Download
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item onClick={() => downloadNote(note, downloadFormats.MARKDOWN)}>
                                    Markdown (.md)
                                </Dropdown.Item>
                                <Dropdown.Item onClick={() => downloadNote(note, downloadFormats.TEXT)}>
                                    Text (.txt)
                                </Dropdown.Item>
                                <Dropdown.Item onClick={() => downloadNote(note, downloadFormats.JSON)}>
                                    JSON (.json)
                                </Dropdown.Item>
                                <Dropdown.Item onClick={() => downloadNote(note, downloadFormats.HTML)}>
                                    HTML (.html)
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>

                        <Link to={`/${note.id}/edit`}>
                            <Button variant="primary">Edit</Button>
                        </Link>
                        
                        <Button onClick={() => {
                            onDelete(note.id)
                            navigate("/")
                        }} variant="outline-danger">Delete</Button>
                        <Link to={"/"}>
                            <Button variant="outline-secondary">Back</Button>
                        </Link>
                    </Stack>
            </Col>
        </Row>
        <ReactMarkdown>{note.markdown}</ReactMarkdown>
    </>
}