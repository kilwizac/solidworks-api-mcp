---
type: method
interface: ISketchPath
member: GetRelationsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [sketches]
---

# ISketchPath.GetRelationsCount

Gets the number of sketch relations in this sketch path.

## Signature

```csharp
System.Int32 GetRelationsCount()
```

## Return Value

Number of sketch relations

## Remarks

Call this method before calling ISketchPath::IGetRelations to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4

## Examples

See the ISketchPath examples.

## See Also

- `ISketchPath.GetRelations`
