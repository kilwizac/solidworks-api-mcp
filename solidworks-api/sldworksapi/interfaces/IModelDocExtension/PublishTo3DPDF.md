---
type: method
interface: IModelDocExtension
member: PublishTo3DPDF
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [core, ui]
---

# IModelDocExtension.PublishTo3DPDF

Creates a 3D PDF for SOLIDWORKS MBD.

## Signature

```csharp
System.Int32 PublishTo3DPDF(System.Object MBDPdfData)
```

## Parameters

- `MBDPdfData` (System.Object): SOLIDWORKS MBD 3D PDF data

## Return Value

Status as defined in swPublishTo3DPDFError_e

## Remarks

SOLIDWORKS Model Based Definition (MBD) is an integrated drawingless manufacturing solution for SOLIDWORKS.

This method:
- requires the that the SOLDWORKS MBD add-in be loaded. (ISldWorks::LoadAddIn)

- corresponds to the Publish to 3D PDF button on the SOLIDWORKS MBD toolbar.

Typical steps for generating a SOLIDWORKS MBD 3D PDF using the SOLIDWORKS API are:
1. Get the MBD3DPdfData object using IModelDocExtension::GetMBD3DPdfData.
2. Set the path and file name of the SOLIDWORKS MBD 3D PDF theme using IMBD3DPdfData::ThemeName.
3. Get standard and custom views using IMBD3DPdfData::GetStandardViews and IMBD3DPdfData::GetMoreViews.
4. Set standard and custom views using IMBD3DPdfData::SetStandardViews and IMBD3DPdfData::SetMoreViews.
5. Get and set text and custom properties in the theme using IMBD3DPdfData::GetTextAndCustomProperties and ITextAndCustomProperty.
6. Set the path for the SOLIDWORKS MBD 3D PDF using IMBD3DPdfData::FilePath.
7. Generate the SOLIDWORKS MBD 3D PDF using this method.

See the SOLIDWORKS Help for details about MBD.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Publish Text and Custom Properties from Theme to MBD 3D PDF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_CSharp.htm)
- [Publish Text and Custom Properties from Theme to MBD 3D PDF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_VBNET.htm)
- [Publish Text and Custom Properties from Theme to MBD 3D PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_VB.htm)
- [Fire Notification When Publishing Part to MBD 3D PDF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Publishing_Part_to_MBD_3D_PDF_Example_CSharp.htm)
- [Fire Notification When Publishing Part to MBD 3D PDF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Publishing_Part_to_MBD_3D_PDF_Example_VBNET.htm)
- [Fire Notification When Publishing Part to MBD 3D PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Publishing_Part_to_MBD_3D_PDF_Example_VB.htm)

## See Also

- `IView3D`
- `IModelDocExtension.PublishSTEP242File`
