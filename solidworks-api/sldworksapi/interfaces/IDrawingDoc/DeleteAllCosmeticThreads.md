---
type: method
interface: IDrawingDoc
member: DeleteAllCosmeticThreads
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP2
categories: [core, drawings, ui]
---

# IDrawingDoc.DeleteAllCosmeticThreads

Deletes all cosmetic threads, which do not have callouts, in a drawing of an assembly only.

## Signature

```csharp
void DeleteAllCosmeticThreads()
```

## Remarks

This method only deletes cosmetic threads in a drawing of an assembly; this method does not delete cosmetic threads in a drawing of a part.

By default, cosmetic threads are not imported into an drawing of an assembly for performance reasons, but are imported into a drawing of part and belong to the features in the part; thus, they cannot be deleted using this method.

This method also does not delete any cosmetic threads with callouts in a drawing of an assembly.

## Availability

SOLIDWORKS 2009 SP2, Revision Number 17.2

## Examples

- [Example on the help page of IDrawingDoc.DeleteAllCosmeticThreads](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IDrawingDoc~DeleteAllCosmeticThreads.html)

## See Also

- `ICThread`
