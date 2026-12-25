---
type: method
interface: IExtrudeFeatureData2
member: GetEndConditionReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IExtrudeFeatureData2.GetEndConditionReference

Gets the reference entity defining the end condition in the forward or reverse direction.

## Signature

```csharp
System.Object GetEndConditionReference(System.Boolean Forward, out System.Int32 ReferenceType)
```

## Parameters

- `Forward` (System.Boolean): True for forward direction, false for reverse
- `ReferenceType` (System.Int32): Reference type as defined by swSelectionReferenceTypes_e

## Return Value

Pointer to the reference entity

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IExtrudeFeatureData2.SetEndConditionReference`
- `IExtrudeFeatureData2.SetEndCondition`
- `IExtrudeFeatureData2.GetEndCondition`
