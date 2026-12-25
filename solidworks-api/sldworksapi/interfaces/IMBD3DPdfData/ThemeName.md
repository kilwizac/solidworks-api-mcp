---
type: property
interface: IMBD3DPdfData
member: ThemeName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IMBD3DPdfData.ThemeName

Gets or sets the path and file name of the theme for this SOLIDWORKS MBD 3D PDF.

## Signature

```csharp
System.String ThemeName {get; set;}
```

## Return Value

Path and file name of the theme

## Remarks

You can also get or set the SOLIDWORKS MBD 3D PDF path for a theme using:
- SOLIDWORKS API. Call:
  - ISldWorks::GetUserPreferenceStringValue(swUserPreferenceStringValue_e.swFileLocationsThemeFolder) or
  - ISldWorks::SetUserPreferenceStringValue(swUserPreferenceStringValue_e.swFileLocationsThemeFolder, <Value>)
- SOLIDWORKS Design user interface. Click Tools > System Options > File Locations > 3D PDF Themes in Show folders for.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Publish Text and Custom Properties from Theme to MBD 3D PDF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_CSharp.htm)
- [Publish Text and Custom Properties from Theme to MBD 3D PDF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_VBNET.htm)
- [Publish Text and Custom Properties from Theme to MBD 3D PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Publish_Text_and_Custom_Properties_from_Theme_to_MBD_3D_PDF_Example_VB.htm)

## See Also

- `IMBD3DPdfData.SetIndependentViewPort`
