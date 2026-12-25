---
type: property
interface: ISnapShot
member: Comment
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
readonly: false
---

# ISnapShot.Comment

Gets or sets the comment on this snapshot.

## Signature

```csharp
System.String Comment {get; set;}
```

## Return Value

Comment (see Remarks)

## Remarks

To add a time stamp to the comment, prepend the comment string with "<TS>".

For example:

snap1.Comment = "<TS> This is a comment for SnapShot1"

generates:

07/29/2011 04:08 PM user_id: This is a comment for SnapShot1

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Open Assembly in Large Design Review Mode (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VB.htm)
- [Open Assembly in Large Design Review Mode (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VBNET.htm)
- [Open Assembly in Large Design Review Mode (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_CSharp.htm)
