---
type: property
interface: ISectionViewData
member: ZonalSection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [documents, ui]
readonly: false
---

# ISectionViewData.ZonalSection

Gets or sets whether the section method is zonal or planar.

## Signature

```csharp
System.Boolean ZonalSection {get; set;}
```

## Return Value

True if the section method is zonal, false if it is planar

## Remarks

Call ISectionViewData::SectionedZones to specify the section zones.

ISectionViewData::ZonalSection must be true for transparent sectioning.

NOTE: Zonal sectioning is only supported on graphics cards that support OpenGL 4.0; zonal sectioning is not supported in Software Only OpenGL.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Selectively and Transparently Section a Section View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_CSharp.htm)
- [Selectively and Transparently Section a Section View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VBNET.htm)
- [Selectively and Transparently Section a Section View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VB.htm)
