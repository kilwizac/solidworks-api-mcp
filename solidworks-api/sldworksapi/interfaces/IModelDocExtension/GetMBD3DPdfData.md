---
type: method
interface: IModelDocExtension
member: GetMBD3DPdfData
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [core, ui]
---

# IModelDocExtension.GetMBD3DPdfData

Gets the SOLIDWORKS MBD 3D PDF data object.

## Signature

```csharp
System.Object GetMBD3DPdfData()
```

## Return Value

IMBD3DPdfData object

## Remarks

SOLIDWORKS Model Based Definition (MBD) is an integrated drawingless manufacturing solution for SOLIDWORKS.

This method requires that the SOLDWORKS MBD add-in be loaded. (ISldWorks::LoadAddIn)

Typical steps for generating a SOLIDWORKS MBD 3D PDF using the SOLIDWORKS API are:
1. Get the MBD3DPdfData object using this method.
2. Set the path and file name of the SOLIDWORKS MBD 3D PDF theme using IMBD3DPdfData::ThemeName.
3. Get standard and custom views using IMBD3DPdfData::GetStandardViews and IMBD3DPdfData::GetMoreViews.
4. Set standard and custom views using IMBD3DPdfData::SetStandardViews and IMBD3DPdfData::SetMoreViews.
5. Get and set text and custom properties in the theme using IMBD3DPdfData::GetTextAndCustomProperties and ITextAndCustomProperty.
6. Set the path for the SOLIDWORKS MBD 3D PDF using IMBD3DPdfData::FilePath.
7. Generate the SOLIDWORKS MBD 3D PDF using IModelDocExtension::PublishTo3DPDF.

See the SOLIDWORKS Help for details about MBD.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Publish Text and Custom Properties from Theme to MBD 3D PDF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_CSharp.htm)
- [Publish Text and Custom Properties from Theme to MBD 3D PDF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_VBNET.htm)
- [Publish Text and Custom Properties from Theme to MBD 3D PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_VB.htm)

## See Also

- `IView3D`
