---
type: method
interface: IModelDoc2
member: SetUserPreferenceToggle
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetUserPreferenceToggle

Obsolete. Superseded by IModelDocExtension::SetUserPreferenceToggle.

## Signature

```csharp
System.Boolean SetUserPreferenceToggle(System.Int32 UserPreferenceValue, System.Boolean OnFlag)
```

## Parameters

- `UserPreferenceValue` (System.Int32): Value to toggle as defined in swUserPreferenceToggle_e
- `OnFlag` (System.Boolean): True to toggle the value on, false to toggle the value off

## Return Value

True if the toggle is successful, false if not

## Remarks

This method is equivalent to interactively setting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Hide or Show All Types (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_or_Show_All_Types_Example_VB.htm)
- [Ignore Feature Colors (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Ignore_Feature_Colors_Example_VB.htm)
