---
type: method
interface: IModelDoc2
member: SetUserPreferenceIntegerValue
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetUserPreferenceIntegerValue

Obsolete. Superseded by IModelDocExtension::SetUserPreferenceInteger.

## Signature

```csharp
System.Boolean SetUserPreferenceIntegerValue(System.Int32 UserPreferenceValue, System.Int32 Value)
```

## Parameters

- `UserPreferenceValue` (System.Int32): User preference value as defined in swUserPreferenceIntegerValue_e
- `Value` (System.Int32): Numeric value you give to the user preference specified in UserPreferenceValue

## Return Value

True if the setting is changed successfully, false if not

## Remarks

This method is equivalent to interactively setting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Set Grid Lines (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Grid_Lines_Example_VB.htm)
