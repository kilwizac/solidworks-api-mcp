---
type: property
interface: ICallout
member: IgnoreValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
readonly: false
---

# ICallout.IgnoreValue

Gets or sets whether to ignore the callout value in the given row.

## Signature

```csharp
System.Boolean IgnoreValue(System.Int32 RowID) {get; set;}
```

## Parameters

- `RowID` (System.Int32): Index of callout row

## Return Value

True to ignore callout value, false to not

## Remarks

Use this API to remove the white space that remains in the callout when ICallout::Value is set to an empty string.

This property applies only to a callout that is independent of a selection or created with IModelDocExtension::CreateCallout.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create a Callout Independent of a Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VB.htm)
- [Create a Callout Independent of a Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VBNET.htm)
- [Create a Callout Independent of a Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_CSharp.htm)
