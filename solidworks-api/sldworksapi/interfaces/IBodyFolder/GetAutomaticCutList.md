---
type: method
interface: IBodyFolder
member: GetAutomaticCutList
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [features, geometry]
---

# IBodyFolder.GetAutomaticCutList

Gets whether to automatically generate a cut list when the first weldment feature is inserted in a part.

## Signature

```csharp
System.Boolean GetAutomaticCutList()
```

## Return Value

True to automatically generate a cut list, false to not

## Remarks

By default, a cut list is automatically generated in new weldment parts. Use IBodyFolder::SetAutomaticCutList to change the default. Use IPartDoc::IsWeldment to get whether the part contains a weldment feature.

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14

## Examples

See the IBodyFolder examples.

## See Also

- `IBodyFolder.UpdateCutList`
- `IBodyFolder.GetCutListType`
- `IBodyFolder.GetCutListSortOptions`
