---
type: property
interface: ICallout
member: SkipColon
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
readonly: false
---

# ICallout.SkipColon

Gets and sets whether to add a colon at the end of the callout label.

## Signature

```csharp
System.Boolean SkipColon {get; set;}
```

## Return Value

False to add a colon, true to not

## Remarks

This property applies only to a callout that is independent of a selection or created with IModelDocExtension::CreateCallout.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create a Callout Independent of a Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VB.htm)
- [Create a Callout Independent of a Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VBNET.htm)
- [Create a Callout Independent of a Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_CSharp.htm)

## See Also

- `ICallout.Label2`
