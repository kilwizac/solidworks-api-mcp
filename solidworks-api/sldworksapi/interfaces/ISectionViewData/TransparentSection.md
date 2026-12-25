---
type: property
interface: ISectionViewData
member: TransparentSection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [documents, ui]
readonly: false
---

# ISectionViewData.TransparentSection

Gets or sets whether transparent sectioning is enabled in this section view.

## Signature

```csharp
System.Boolean TransparentSection {get; set;}
```

## Return Value

True if transparent sectioning is enabled, false if not

## Remarks

You can specify which sectioned bodies in multibody parts or which sectioned components in assemblies to transparently section. See ISectionViewData::TransparencyList and ISectionViewData::SectionTransparentItemsTransparent.

ISectionViewData::TransparentSection is only available if ISectionViewData::ZonalSection is true.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Selectively and Transparently Section a Section View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_CSharp.htm)
- [Selectively and Transparently Section a Section View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VBNET.htm)
- [Selectively and Transparently Section a Section View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VB.htm)

## See Also

- `ISectionViewData.TransparencyValue`
- `ISectionViewData.SelectiveSection`
