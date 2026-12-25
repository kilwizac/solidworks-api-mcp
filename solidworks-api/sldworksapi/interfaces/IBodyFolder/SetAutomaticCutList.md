---
type: method
interface: IBodyFolder
member: SetAutomaticCutList
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [features, geometry]
---

# IBodyFolder.SetAutomaticCutList

Sets whether to automatically generate a cut list when the first weldment feature is inserted in a part.

## Signature

```csharp
System.Boolean SetAutomaticCutList(System.Boolean CutList)
```

## Parameters

- `CutList` (System.Boolean): True to automatically generate a cut list, false to not

## Return Value

True if enabled, false if not (see Remarks)

## Remarks

Use IBodyFolder::GetAutomaticCutList to find out if automatic generation of a cut list is enabled.

This method returns false if:
- the part does not contain a weldment feature. Use IPartDoc::IsWeldment to find out
  if the part contains this feature.
- a cut list folder already exists in the part. You must delete the cut list before
  you can enable automatic generation.

## Availability

SOLIDWORKS 2006 SP2 and later

## Examples

- [IBodyFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBodyFolder.html)

## See Also

- `IBodyFolder.UpdateCutList`
- `IBodyFolder.GetCutListType`
