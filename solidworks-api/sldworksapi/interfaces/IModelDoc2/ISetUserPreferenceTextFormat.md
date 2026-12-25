---
type: method
interface: IModelDoc2
member: ISetUserPreferenceTextFormat
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ISetUserPreferenceTextFormat

Obsolete. Superseded by IModelDocExtension::SetUserPreferenceTextFormat.

## Signature

```csharp
System.Boolean ISetUserPreferenceTextFormat(System.Int32 UserPreferenceValue, TextFormat Value)
```

## Parameters

- `UserPreferenceValue` (System.Int32): User preference to change as defined in swUserPreferenceTextFormat_e
- `Value` (TextFormat): Text format to which to assign the user preference specified in UserPreferenceValue

## Return Value

True if the setting is changed successfully, false if not

## Remarks

This method is

- intended for setting detailing text formats.
- equivalent to interactively setting document options in the SOLIDWORKS Design software.

See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
