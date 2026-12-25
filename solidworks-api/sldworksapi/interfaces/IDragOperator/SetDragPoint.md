---
type: method
interface: IDragOperator
member: SetDragPoint
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IDragOperator.SetDragPoint

Sets the drag point.

## Signature

```csharp
System.Boolean SetDragPoint(System.Object Point)
```

## Parameters

- `Point` (System.Object): Array of size 3 containing the X, Y, Z coordinate of the drag point

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDragOperator.GetDragPoint`
- `IDragOperator.IGetDragPoint`
- `IDragOperator.ISetDragPoint`
