---
type: method
interface: ISketchPath
member: IGetConstraints
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [sketches]
---

# ISketchPath.IGetConstraints

Gets the names of the constraints in this sketch path.

## Signature

```csharp
System.String IGetConstraints(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch constraints

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch constraints

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISketchPath::GetConstraintsCount to get the value of count.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4

## See Also

- `ISketchPath.GetConstraints`
