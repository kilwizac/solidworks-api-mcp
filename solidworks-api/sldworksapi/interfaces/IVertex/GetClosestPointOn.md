---
type: method
interface: IVertex
member: GetClosestPointOn
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, geometry]
---

# IVertex.GetClosestPointOn

Gets the closest point on the vertex using the X, Y, Z input point.

## Signature

```csharp
System.Object GetClosestPointOn(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): X value of the input point
- `Y` (System.Double): Y value of the input point
- `Z` (System.Double): Z value of the input point

## Return Value

Array of five doubles representing the X, Y, Z point on the vertex

## Remarks

Because a vertex is a point, you should receive the X,Y,Z location for the actual vertex.

## See Also

- `IVertex.IGetClosestPointOn`
