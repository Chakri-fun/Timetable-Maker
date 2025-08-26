async function loadTemplate(templateFilePath, templateId) {
  const response = await fetch(templateFilePath);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const htmlText = await response.text();
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlText, "text/html");
  const template = doc.querySelector(`#${templateId}`);

  if (template) {
    return document.importNode(template.content, true);
  } else {
    console.warn(
      `Template with ID ${templateId} not found in ${templateFilePath}`
    );
    return null;
  }
}
function Result(selectobj) {
  main_section = document.getElementById("main-section");
  main_section.innerHTML = "";
  loadTemplate(
    `/Institutions/${document.getElementById("institute").value}.html`,
    `timetable-${selectobj.value}`
  )
    .catch((_) =>
      main_section.appendChild(
        document.getElementById("Others-Template").content.cloneNode(true)
      )
    )
    .then((template) => {
      if (template) {
        loadTemplate( `/Institutions/${document.getElementById("institute").value}.html`, "class-chooser")
          .then((chooser) => {
            main_section.appendChild(chooser);
            main_section.appendChild(template);
            window.setupDragAndDrop(main_section);
          });
      } else {
        main_section.appendChild(
          document.getElementById("Others-Template").content.cloneNode(true)
        );
      }
    });
}
function Classifier() {
  classSection = document.getElementById("classifier");
  classSection.innerHTML = "";
  loadTemplate(
    `/Institutions/${document.getElementById("institute").value}.html`,
    "classifier"
  )
    .catch((_) =>
      classSection.appendChild(
        document.getElementById("Others-Template").content.cloneNode(true)
      )
    )
    .then((template) => {
      if (template) {
        
        classSection.appendChild(template);
      } else {
        classSection.appendChild(
          document.getElementById("Others-Template").content.cloneNode(true)
        );
      }
    });
}