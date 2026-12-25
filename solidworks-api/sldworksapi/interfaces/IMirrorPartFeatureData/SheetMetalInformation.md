---
type: property
interface: IMirrorPartFeatureData
member: SheetMetalInformation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, parts]
readonly: false
---

# IMirrorPartFeatureData.SheetMetalInformation

Gets or sets whether to transfer the sheet-metal and flat-pattern information from the original sheet-metal part to the mirrored part.

## Signature

```csharp
System.Boolean SheetMetalInformation {get; set;}
```

## Return Value

True to transfer the sheet-metal and flat-pattern information from the original sheet-metal part to the mirrored part, false to not

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Mirror Sheet-metal Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Sheet-metal_Part_Example_CSharp.htm)
- [Mirror Sheet-metal Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Sheet-metal_Part_Example_VBNET.htm)
- [Mirror Sheet-metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_Sheet-metal_Part_Example_VB.htm)

## See Also

- `IMirrorPartFeatureData.UnlockedProperties`
