---
type: method
interface: IDragOperator
member: IGetDragPoint
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IDragOperator.IGetDragPoint

Gets the drag point.

## Signature

```csharp
System.Boolean IGetDragPoint(out System.Double Point)
```

## Parameters

- `Point` (System.Double): Array containing the X, Y, Z coordinates of the drag point

## Return Value

True if successful, false if not

## Remarks

Unless set to another value by IDragOperator::ISetDragPoint, this value is the origin of the component.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDragOperator.GetDragPoint`
- `IDragOperator.SetDragPoint`
