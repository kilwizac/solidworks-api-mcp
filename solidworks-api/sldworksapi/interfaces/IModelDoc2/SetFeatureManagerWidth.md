---
type: method
interface: IModelDoc2
member: SetFeatureManagerWidth
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.SetFeatureManagerWidth

Sets the width of the FeatureManager design tree.

## Signature

```csharp
System.Int32 SetFeatureManagerWidth(System.Int32 Width)
```

## Parameters

- `Width` (System.Int32): Width of the FeatureManager design tree, in pixels

## Return Value

Status of the set width operation (see Remarks)

## Remarks

The retval argument indicates the success or failure of the set width operation:

| A value of... | Indicates setting of window width... |
|---|---|
| 0 | Succeeded |
| -1 | Failed |

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Change Width of FeatureManager Design Tree (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Width_of_FeatureManager_Design_Tree_Example_VB.htm)

## See Also

- `IModelDoc2.GetFeatureManagerWidth`
