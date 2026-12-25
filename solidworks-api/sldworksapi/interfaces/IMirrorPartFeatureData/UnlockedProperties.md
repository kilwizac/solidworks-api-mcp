---
type: property
interface: IMirrorPartFeatureData
member: UnlockedProperties
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, parts]
readonly: false
---

# IMirrorPartFeatureData.UnlockedProperties

Gets or sets whether to enable editing of the sheet-metal definition in this mirrored sheet-metal part.

## Signature

```csharp
System.Boolean UnlockedProperties {get; set;}
```

## Return Value

True to enable editing of the sheet-metal definition in this mirrored sheet-metal part, false to not

## Remarks

IMirrorPartFeatureData::SheetMetalInformation must be true to access the sheet-metal definition of the mirrored sheet-metal part. Editing the sheet-metal definition updates cut-list properties.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Mirror Sheet-metal Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Sheet-metal_Part_Example_CSharp.htm)
- [Mirror Sheet-metal Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Sheet-metal_Part_Example_VBNET.htm)
- [Mirror Sheet-metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Sheet-metal_Part_Example_VB.htm)
