---
type: property
interface: ICosmosMotionStudyProperties
member: DeleteRedundantConstraints
returns: System.Boolean
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# ICosmosMotionStudyProperties.DeleteRedundantConstraints

Gets or sets whether to delete redundant constraints.

## Signature

```csharp
System.Boolean DeleteRedundantConstraints {get; set;}
```

## Return Value

True to automatically delete redundant constraints, false to not

## Remarks

This property deletes all redundant constraints, leaving a fully constrained assembly. The remaining constraints support the loads in the system.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
