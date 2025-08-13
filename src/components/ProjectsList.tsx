import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

interface Project {
  id: number
  name: string
  location: string
  status: string
}

export default function ProjectsList() {
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase.from('projects').select('*')
      if (error) {
        console.error(error)
      } else {
        setProjects(data || [])
      }
    }

    fetchProjects()
  }, [])

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Projects</h1>
      <ul>
        {projects.map((project) => (
          <li key={project.id} className="border p-2 mb-2">
            <strong>{project.name}</strong> — {project.location} ({project.status})
          </li>
        ))}
      </ul>
    </div>
  )
}
