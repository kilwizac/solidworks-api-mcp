---
type: method
interface: ICallout
member: SetLeader
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [ui]
---

# ICallout.SetLeader

Sets the leader properties of the callout.

## Signature

```csharp
System.Boolean SetLeader(System.Boolean Visible, System.Boolean Multiple)
```

## Parameters

- `Visible` (System.Boolean): True to display the leader, false to not (see Remarks)
- `Multiple` (System.Boolean): True to display multiple leaders, false to not

## Return Value

True if the operation is successful, false if not

## Remarks

You can only use this method before the callout is shown or while the callout is hidden.

If Visible is set to false, then ICallout::TargetStyle is automatically set to swCalloutTargetStyle_None.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create a Callout Independent of a Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_CSharp.htm)
- [Create a Callout Independent of a Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VBNET.htm)
- [Create a Callout Independent of a Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VB.htm)

## See Also

- `ICallout.GetLeader`
