---
type: property
interface: ISldWorks
member: EnableFileMenu
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, file-io, ui]
readonly: false
---

# ISldWorks.EnableFileMenu

Gets or sets whether to enable file-related menus and toolbars.

## Signature

```csharp
System.Boolean EnableFileMenu {get; set;}
```

## Return Value

True to enable file-related menus and toolbars (e.g., open a document, create a new document, open a recent document, etc.,); false to disable file-related menus and toolbars

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ISldWorks.EnableFileMenu](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~EnableFileMenu.html)

## See Also

- `IModelDoc2.Toolbars`
