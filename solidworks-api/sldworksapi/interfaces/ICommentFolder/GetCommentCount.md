---
type: method
interface: ICommentFolder
member: GetCommentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# ICommentFolder.GetCommentCount

Gets the number of comments in this folder.

## Signature

```csharp
System.Int32 GetCommentCount()
```

## Return Value

Number of comments in the folder

## Remarks

Call this method before calling ICommentFolder::IGetComments to determine the size of the array for that method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Get Comments in Comments Folder (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_CSharp.htm)
- [Get Comments in Comments Folder (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_VBNET.htm)
- [Get Comments in Comments Folder (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Comments_in_Comments_Folder_Example_VB.htm)
