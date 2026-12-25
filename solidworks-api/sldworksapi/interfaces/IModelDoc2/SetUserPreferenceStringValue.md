---
type: method
interface: IModelDoc2
member: SetUserPreferenceStringValue
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetUserPreferenceStringValue

Obsolete. Superseded by IModelDocExtension::SetUserPreferenceString.

## Signature

```csharp
System.Boolean SetUserPreferenceStringValue(System.Int32 UserPreference, System.String Value)
```

## Parameters

- `UserPreference` (System.Int32): User preference value as defined in swUserPreferenceStringValue_e
- `Value` (System.String): Value of the user preference specified in UserPreference

## Return Value

True if user preference value is changed, false if not

## Remarks

This method is equivalent to interactively setting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
