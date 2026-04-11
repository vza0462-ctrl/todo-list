export function addForm() {
    return `
        <div class="modal">
        <div class="modal-box">
            <h2>Add Project</h2>

            <div class="form-group">
            <label>Project Name</label>
            <input type="text" class="project-input" placeholder="Enter project name"/>
            </div>

            <div class="form-group">
            <label>Priority</label>
            <select class="project-priority">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>
            </div>

            <div class="modal-actions">
            <button class="save-pro">Save</button>
            <button class="close-modal">Cancel</button>
            </div>
        </div>
        </div>
    `
}