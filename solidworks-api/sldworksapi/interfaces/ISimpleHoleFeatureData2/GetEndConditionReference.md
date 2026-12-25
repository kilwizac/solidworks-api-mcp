---
type: method
interface: ISimpleHoleFeatureData2
member: GetEndConditionReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [features]
---

# ISimpleHoleFeatureData2.GetEndConditionReference

Gets the reference entity that defines the end condition for this simple hole feature.

## Signature

```csharp
System.Object GetEndConditionReference(out System.Int32 ReferenceType)
```

## Parameters

- `ReferenceType` (System.Int32): Reference type as defined in swSelectionReferenceTypes_e

## Return Value

Reference entity

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 SP1, Revision Number 11.1

## Examples

See ISimpleHoleFeatureData2 examples.

## See Also

- `ISimpleHoleFeatureData2.SetEndConditionReference`
- `ISimpleHoleFeatureData2.Face`
- `ISimpleHoleFeatureData2.IFace`
- `ISimpleHoleFeatureData2.IVertex`
- `ISimpleHoleFeatureData2.Vertex`
- `ISimpleHoleFeatureData2.Type`
