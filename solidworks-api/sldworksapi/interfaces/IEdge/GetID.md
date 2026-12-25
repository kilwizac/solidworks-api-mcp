---
type: method
interface: IEdge
member: GetID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [documents, geometry]
---

# IEdge.GetID

Gets the edge ID of this edge in an imported body.

## Signature

```csharp
System.Int32 GetID()
```

## Return Value

Edge ID of this edge in an imported body

## Remarks

SOLIDWORKS uses this ID to track edges of imported bodies.

The ID of the edge of an imported body:
- is not saved with the document.
- must be unique.
- can be changed by any third-party application. The intent is that if you assign an ID to an edge of an imported body, you can refer to that edge within your application.
- is not the same as a persistent reference ID or tracking ID.

Use the IAttribute object to store data with an edge.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IEdge.RemoveId`
- `IEdge.SetId`
