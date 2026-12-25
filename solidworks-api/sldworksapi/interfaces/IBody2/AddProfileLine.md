---
type: method
interface: IBody2
member: AddProfileLine
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.AddProfileLine

Creates a line profile curve and returns a pointer to that curve.

## Signature

```csharp
System.Object AddProfileLine(System.Object RootPoint, System.Object Direction)
```

## Parameters

- `RootPoint` (System.Object): Array of 3 doubles (x,y,z)
- `Direction` (System.Object): Array of 3 doubles (x,y,z)

## Return Value

Object for the line profile curve

## Remarks

You can use this method with IBody2::CreateRevolutionSurface to generate a cylindrical surface of revolution or with IBody2::CreateExtrusionSurface to generate a tabulated cylinder.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.IAddProfileLine`
