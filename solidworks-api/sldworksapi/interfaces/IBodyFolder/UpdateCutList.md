---
type: method
interface: IBodyFolder
member: UpdateCutList
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [features, geometry]
---

# IBodyFolder.UpdateCutList

Updates an automatically generated cut list.

## Signature

```csharp
System.Boolean UpdateCutList()
```

## Return Value

True if the automatically generated cut list is successfully updated, false if not or because the document does not contain an automatically generated cut list

## Remarks

You must specify when to update an automatically generated cut list in a part document. However, an automatically generated cut list in a drawing is automatically updated when you open a drawing that references the cut list.

To find out if the part contains a weldment feature, use IPartDoc::IsWeldment. If it does, then use IBodyFolder::GetAutomaticCutList to find out if automatic generation of a cut list is enabled.

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14

## See Also

- `IBodyFolder.SetAutomaticCutList`
- `IBodyFolder.GetCutListType`
