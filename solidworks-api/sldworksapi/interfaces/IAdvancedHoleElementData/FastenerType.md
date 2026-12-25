---
type: property
interface: IAdvancedHoleElementData
member: FastenerType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IAdvancedHoleElementData.FastenerType

Gets or sets the fastener type for this Advanced Hole element.

## Signature

```csharp
System.Int32 FastenerType {get; set;}
```

## Return Value

Hole fastener type as defined in swWzdHoleStandardFastenerTypes_e

## Remarks

The hole fastener must match the IAdvancedHoleElementData::Standard and be appropriate for the IAdvancedHoleElementData::ElementType, or an error occurs.

If IAdvancedHoleElementData::ElementType is set to swAdvWzdGeneralHoleTypes_e.swAdvWzdTaperTap, then this property gets and sets only swWzdHoleStandardFastenerTypes_e.*TaperedPipeTap.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IAdvancedHoleElementData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedHoleElementData.html)
