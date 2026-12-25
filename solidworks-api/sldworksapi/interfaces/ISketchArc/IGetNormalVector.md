---
type: method
interface: ISketchArc
member: IGetNormalVector
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [sketches]
---

# ISketchArc.IGetNormalVector

Gets the normal to the arc.

## Signature

```csharp
System.Double IGetNormalVector()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of 3 doubles (x,y,z), which represents the unit vector normal to the arc

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `ISketchArc.GetNormalVector`
