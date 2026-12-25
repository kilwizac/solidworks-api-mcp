---
type: method
interface: ICommentFolder
member: IGetComments
returns: Comment
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# ICommentFolder.IGetComments

Gets all of the comments in this folder.

## Signature

```csharp
Comment IGetComments(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of comments in the folder

## Return Value

- in-process, unmanaged C++: Pointer to an array of IComment objects

VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [ICommentFolder::GetCommentCount](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICommentFolder~GetCommentCount.html)

## See Also

- `ICommentFolder.GetComments`
