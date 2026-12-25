---
type: property
interface: IWeldmentBeadFeatureData
member: BeadType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# IWeldmentBeadFeatureData.BeadType

Gets or sets the type of weld bead.

## Signature

```csharp
System.Int32 BeadType(System.Int32 Side) {get; set;}
```

## Parameters

- `Side` (System.Int32): Side as defined in swWeldBeadSide_e

## Return Value

Type as defined in swWeldBeadType_e

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

See the IWeldmentBeadFeatureData examples.

## See Also

- `IWeldmentBeadFeatureData.UseOtherSide`
