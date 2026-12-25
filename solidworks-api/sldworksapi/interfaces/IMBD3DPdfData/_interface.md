---
type: interface
interface: IMBD3DPdfData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IMBD3DPdfData

Gains access to the details for publishing a SOLIDWORKS MBD 3D PDF.

## Remarks

SOLIDWORKS Model Based Definition (MBD) is an integrated drawingless manufacturing solution for SOLIDWORKS.

This interface and its methods and properties require that the SOLDWORKS MBD add-in be loaded. (ISldWorks::LoadAddIn)

The MBD3DPdfData object corresponds to the SOLIDWORKS MBD Publish to 3D PDF PropertyManager page.

Typical steps for generating a SOLIDWORKS MBD 3D PDF using the SOLIDWORKS API are:
1. Get the MBD3DPdfData object using IModelDocExtension::GetMBD3DPdfData.
2. Set the path and file name of the SOLIDWORKS MBD 3D PDF theme using IMBD3DPdfData::ThemeName.
3. Get standard and custom views using IMBD3DPdfData::GetStandardViews and IMBD3DPdfData::GetMoreViews.
4. Set standard and custom views using IMBD3DPdfData::SetStandardViews and IMBD3DPdfData::SetMoreViews.
5. Get and set text and custom properties in the theme using IMBD3DPdfData::GetTextCustomProperties and ITextAndCustomProperty.
6. Set the path for the SOLIDWORKS MBD 3D PDF using IMBD3DPdfData::FilePath.
7. Generate the SOLIDWORKS MBD 3D PDF using IModelDocExtension::PublishTo3DPDF.

See the SOLIDWORKS Help for details about MBD.

## Examples

- [Publish Text and Custom Properties from Theme to MBD 3D PDF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_CSharp.htm)
- [Publish Text and Custom Properties from Theme to MBD 3D PDF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_VBNET.htm)
- [Publish Text and Custom Properties from Theme to MBD 3D PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_VB.htm)
- [Export BOM's Second Column to BOM Table Area (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOM's_Second_Column_to_BOM_Table_Area_Example_CSharp.htm)
- [Export BOM's Second Column to BOM Table Area (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOM's_Second_Column_to_BOM_Table_Area_Example_VBNET.htm)
- [Export BOM's Second Column to BOM Table Area (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Export_BOM's_Second_Column_to_BOM_Table_Area_Example_VB.htm)
- [Fire Notification When Publishing Part to MBD 3D PDF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Publishing_Part_to_MBD_3D_PDF_Example_VBNET.htm)
- [Fire Notification When Publishing Part to MBD 3D PDF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Publishing_Part_to_MBD_3D_PDF_Example_CSharp.htm)
- [Fire Notification When Publishing Part to MBD 3D PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Publishing_Part_to_MBD_3D_PDF_Example_VB.htm)

## See Also

- `IModelDocExtension.PublishTo3DPDF`
- `IView3D`

## Accessors

- `IModelDocExtension.GetMBD3DPdfData`
