import { FormEvent, useRef, useState, ChangeEvent } from "react";
import {Form, Stack, Row, Col, Button} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import CreatableReactSelect from "react-select/creatable";
import { NoteData, Tag } from "./App";
import { v4 as uuidV4 } from "uuid"

type NoteFormProps = {
    onSubmit: (data: NoteData) => void
    onAddTag: (tag: Tag) => void
    availableTags: Tag[]
} & Partial<NoteData>

export function NoteForm({onSubmit, onAddTag, availableTags, title = "", markdown = "", tags = []}: NoteFormProps){
    const titleRef = useRef<HTMLInputElement>(null)
    const markdownRef = useRef<HTMLTextAreaElement>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [setectedTags, setSetectedTags] = useState<Tag[]>(tags)
    const navigate = useNavigate()
    
    const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onload = async (e) => {
                const content = e.target?.result as string
                if (markdownRef.current) {
                    markdownRef.current.value = content
                }
                // Set title to filename without extension if no title is entered
                if (titleRef.current && !titleRef.current.value) {
                    titleRef.current.value = file.name.replace(/\.[^/.]+$/, "")
                }
            }
            reader.readAsText(file)
        }
    }
    
    function handleSubmit(e: FormEvent){
        e.preventDefault()

        onSubmit({
            title: titleRef.current!.value,
            markdown: markdownRef.current!.value,
            tags: setectedTags,
        })
        navigate("..")
    }

    return (
    <Form onSubmit={handleSubmit}>
        <Stack gap={4}>
            <Stack gap={1}>
                <Row>
                    {/* File Upload */}
                    <Col xs={12} className="mb-3">
                        <Form.Group controlId="fileUpload">
                            <Form.Label>Upload Note (Optional)</Form.Label>
                            <Form.Control 
                                type="file" 
                                ref={fileInputRef}
                                accept=".md,.txt,.markdown"
                                onChange={handleFileUpload}
                            />
                            <Form.Text style={{ color: 'var(--bs-body-color)', opacity: 0.75 }}>
                                Supports Markdown (.md) and text (.txt) files
                            </Form.Text>
                        </Form.Group>
                    </Col>
                </Row>
                <Row>
                    {/* Title Fields */}
                    <Col>
                        <Form.Group controlId="title">
                            <Form.Label>Title</Form.Label>
                            <Form.Control ref={titleRef} required defaultValue={title}/>
                        </Form.Group>
                    </Col>
                    {/* Tags Fields */}
                    <Col>
                        <Form.Group controlId="tags">
                            <Form.Label>Tags</Form.Label>
                            <CreatableReactSelect 
                                onCreateOption={label => {
                                    const newTag = { id: uuidV4(), label}
                                    onAddTag(newTag)
                                    setSetectedTags(prev => [...prev,newTag])
                                }}
                                value={setectedTags.map(tag => {
                                    return {label: tag.label, value: tag.id}
                                })} 
                                options={availableTags.map(tag => {
                                    return {label: tag.label, value: tag.id}
                                })}
                                onChange={tags => {
                                    setSetectedTags(tags.map(tag => {
                                        return {label: tag.label, id: tag.value}
                                    }))
                                }}
                                isMulti
                                classNames={{
                                    control: () => 'select__control',
                                    menu: () => 'select__menu',
                                    option: () => 'select__option'
                                }}
                            />
                        </Form.Group>
                    </Col>
                </Row>
            </Stack>
            {/* Body markdowm section */}
            <Form.Group controlId="markdown">
                <Form.Label>Body</Form.Label>
                <Form.Control defaultValue={markdown} required as="textarea" ref={markdownRef} rows={15}/>
            </Form.Group>
            {/* Buttons */}
            <Stack direction="horizontal" gap={2} className="justify-content-end">
                <Button type="submit" variant="primary">Save</Button>
                <Link to="..">
                    <Button type="button" variant="outline-secondary">Cancel</Button>
                </Link>
            </Stack>
        </Stack>
    </Form>
    ) 
}