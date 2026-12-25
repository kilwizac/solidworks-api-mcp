---
type: property
interface: IDragOperator
member: DragCorrected
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP3
categories: [assemblies]
readonly: true
---

# IDragOperator.DragCorrected

Gets whether or not the drag operation was corrected.

## Signature

```csharp
System.Boolean DragCorrected {get;}
```

## Return Value

True if remedial action occurred, false if not

## Remarks

If the desired orientation set by IDragOperator::Drag or IDragOperator::IDrag was not honored and remedial action occurred, then this property is set. This property is not set by IDragOperator::DragAsUI.

## Availability

SOLIDWORKS 2004 SP3, Revision Number 12.3
