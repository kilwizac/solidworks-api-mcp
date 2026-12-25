---
type: method
interface: IModelDoc2
member: GetUserPreferenceTextFormat
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetUserPreferenceTextFormat

Obsolete. Superseded by IModelDocExtension::GetUserPreferenceTextFormat.

## Signature

```csharp
System.Object GetUserPreferenceTextFormat(System.Int32 UserPreferenceValue)
```

## Parameters

- `UserPreferenceValue` (System.Int32): Value as defined in swUserPreferenceTextFormat_e

## Return Value

Text format associated with UserPreferenceValue

## Remarks

This method is equivalent to interactively getting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Format of Note Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Format_of_Note_Text_Example_VB.htm)
- [Replace Dimension With Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Dimension_with_Text_Example_VB.htm)
