---
type: method
interface: ISketchPath
member: IGetRelations
returns: SketchRelation
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [sketches]
---

# ISketchPath.IGetRelations

Gets the sketch relations for this sketch path.

## Signature

```csharp
SketchRelation IGetRelations(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch relations

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch relations

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISketchPath::GetRelationsCount to get the value of Count.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4

## See Also

- `ISketchPath.GetRelations`
