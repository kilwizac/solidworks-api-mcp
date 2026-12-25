---
type: method
interface: ISldWorks
member: GetCurrentLanguage
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [core, documents, ui]
---

# ISldWorks.GetCurrentLanguage

Gets the current language used by SOLIDWORKS Design.

## Signature

```csharp
System.String GetCurrentLanguage()
```

## Return Value

Current language

## Remarks

Possible return values are:

- chinese
- chinese-simplified
- czech
- english
- french

- german
- italian
- japanese
- korean
- polish

- portuguese-brazilian
- russian
- spanish
- turkish

You can see the current language in use by the SOLIDWORKS Design application in the SOLIDWORKS Design resources (dialogs, menus, and so on).

You can use the return value to set your local resource usage.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Language and Localized Menu Names (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Language_and_Localized_Menu_Names_Example_VB.htm)
