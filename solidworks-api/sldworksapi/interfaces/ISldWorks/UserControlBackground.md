---
type: property
interface: ISldWorks
member: UserControlBackground
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.UserControlBackground

Gets and sets whether the user has control over the application.

## Signature

```csharp
System.Boolean UserControlBackground {get; set;}
```

## Return Value

True if the user has control over the application, false if not (see Remarks)

## Remarks

Setting this property to true causes the SOLIDWORKS Design application to run in the background and not be visible. Use ISldWorks::UserControl if you want to run the SOLIDWORKS Design application in the foreground and be visible.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISldWorks.UserControl`
- `ISldWorks.Visible`
- `IFrame.KeepInvisible`
