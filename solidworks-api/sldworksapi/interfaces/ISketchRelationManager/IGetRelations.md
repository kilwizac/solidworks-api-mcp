---
type: method
interface: ISketchRelationManager
member: IGetRelations
returns: SketchRelation
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [sketches]
---

# ISketchRelationManager.IGetRelations

Gets all of the sketch relations in the sketch based on the specified filter.

## Signature

```csharp
SketchRelation IGetRelations(System.Int32 Filter, System.Int32 Count)
```

## Parameters

- `Filter` (System.Int32): Sketch relation as defined in swSketchRelationFilterType_e
- `Count` (System.Int32): Number of sketch relations

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch relations

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Because some of the objects may be NULL, you should check for this before accessing them. You should deallocate on any dynamically allocated memory.

Call ISketchRelationManager::GetRelationsCount before calling this method to get the value for Count.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISketchRelationManager.GetRelations`
