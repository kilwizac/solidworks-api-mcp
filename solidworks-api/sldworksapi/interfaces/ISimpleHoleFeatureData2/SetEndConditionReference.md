---
type: method
interface: ISimpleHoleFeatureData2
member: SetEndConditionReference
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [features]
---

# ISimpleHoleFeatureData2.SetEndConditionReference

Sets the reference entity that defines the end condition for this simple hole feature.

## Signature

```csharp
void SetEndConditionReference(System.Object PDisp)
```

## Parameters

- `PDisp` (System.Object): Reference entity

## Remarks

Valid end conditions are defined in swSelectionReferenceTypes_e.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 SP1, Revision Number 11.1

## Examples

See ISimpleHoleFeatureData2 examples.

## See Also

- `ISimpleHoleFeatureData2.GetEndConditionReference`
- `ISimpleHoleFeatureData2.Face`
- `ISimpleHoleFeatureData2.IFace`
- `ISimpleHoleFeatureData2.IVertex`
- `ISimpleHoleFeatureData2.Vertex`
- `ISimpleHoleFeatureData2.Type`
