---
type: property
interface: IMBD3DPdfData
member: CreateAttachSTEP242
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [ui]
readonly: false
---

# IMBD3DPdfData.CreateAttachSTEP242

Gets or sets whether to export SOLIDWORKS parts and assemblies to STEP 242 format and attach the STEP 242 file to the SOLIDWORKS MBD 3D PDF.

## Signature

```csharp
System.Boolean CreateAttachSTEP242 {get; set;}
```

## Return Value

True to export SOLIDWORKS parts and assemblies to STEP 242 format and attach the STEP 242 file to SOLIDWORKS MBD 3D PDF, false to not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Attach Files to MBD 3D PDF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Attach_Files_to_MBD_3D_PDF_Example_CSharp.htm)
- [Attach Files to MBD 3D PDF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Attach_Files_to_MBD_3D_PDF_Example_VBNET.htm)
- [Attach Files to MBD 3D PDF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Attach_Files_to_MBD_3D_PDF_Example_VB.htm)

## See Also

- `IModelDocExtension.PublishSTEP242File`
