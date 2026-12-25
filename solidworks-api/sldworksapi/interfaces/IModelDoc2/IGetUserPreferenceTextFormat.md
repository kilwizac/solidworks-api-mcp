---
type: method
interface: IModelDoc2
member: IGetUserPreferenceTextFormat
returns: TextFormat
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetUserPreferenceTextFormat

Obsolete. Superseded by IModelDocExtension::GetUserPreferenceTextFormat.

## Signature

```csharp
TextFormat IGetUserPreferenceTextFormat(System.Int32 UserPreferenceValue)
```

## Parameters

- `UserPreferenceValue` (System.Int32): Value as defined in swUserPreferenceTextFormat_e

## Return Value

Text format associated with UserPreferenceValue

## Remarks

This method is equivalent to interactively getting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
