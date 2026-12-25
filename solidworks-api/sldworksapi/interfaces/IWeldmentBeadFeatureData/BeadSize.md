---
type: property
interface: IWeldmentBeadFeatureData
member: BeadSize
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# IWeldmentBeadFeatureData.BeadSize

Gets or sets the length of the leg of the weld bead.

## Signature

```csharp
System.Double BeadSize(System.Int32 Side) {get; set;}
```

## Parameters

- `Side` (System.Int32): Side as defined by swWeldBeadSide_e

## Return Value

Length of the leg

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [IWeldmentBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldmentBeadFeatureData.html)
