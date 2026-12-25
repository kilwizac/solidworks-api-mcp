---
type: method
interface: IInstanceToVaryOptions
member: GetModifiedInstances
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# IInstanceToVaryOptions.GetModifiedInstances

Gets instance numbers of modified pattern instances of the specified type.

## Signature

```csharp
System.Object GetModifiedInstances(System.Int32 ModificationType)
```

## Parameters

- `ModificationType` (System.Int32): Modification type as defined by swInstanceToVaryModificationType_e

## Return Value

Array of pattern instance numbers

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## See Also

- `IInstanceToVaryOptions.GetModifiedDimensions`
- `IInstanceToVaryOptions.GetD1ModifiedSpacingValue`
- `IInstanceToVaryOptions.GetD2ModifiedSpacingValue`
