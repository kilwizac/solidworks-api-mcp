---
type: method
interface: IModelDoc2
member: SetUserPreferenceTextFormat
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetUserPreferenceTextFormat

Obsolete. Superseded by IModelDocExtension::SetUserPreferenceTextFormat.

## Signature

```csharp
System.Boolean SetUserPreferenceTextFormat(System.Int32 UserPreferenceValue, System.Object Value)
```

## Parameters

- `UserPreferenceValue` (System.Int32): User preference to change as defined in swUserPreferenceTextFormat_e
- `Value` (System.Object): Text format to which to assign the user preference specified in UserPreferenceValue

## Return Value

True if the setting is changed successfully, false if not

## Remarks

This method is equivalent to interactively setting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
