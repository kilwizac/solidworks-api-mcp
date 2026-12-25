---
type: property
interface: IModelDocExtension
member: CustomPropertyBuilderTemplate
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, ui]
readonly: false
---

# IModelDocExtension.CustomPropertyBuilderTemplate

Gets or sets the custom property builder template for this part.

## Signature

```csharp
System.String CustomPropertyBuilderTemplate(System.Boolean WeldmentTemplate) {get; set;}
```

## Parameters

- `WeldmentTemplate` (System.Boolean): True if a weldment part, false if not (see Remarks)

## Return Value

File name of the custom property builder template (see Remarks)

## Remarks

If WeldmentTemplate is:
- True, then this property gets or sets *.wldprp.
- False, then this property gets or sets *.prtprp.

All custom property builder templates are stored in the file location specified in Tools > Options > File Locations > Custom Property Files.

This property corresponds to the setting in the Template Options dialog that appears when you click on the button next to More Properties in the Custom Properties task pane. When you create a custom property layout, a template is created. The button is activated for parts and weldments only after a custom properties tab layout is created. The weldment custom property template (*.wldprp) can be created or modified only if a cut list item is selected in the Cut list folder.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Example on the help page of IModelDocExtension.CustomPropertyBuilderTemplate](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IModelDocExtension~CustomPropertyBuilderTemplate.html)
