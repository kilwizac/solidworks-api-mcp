---
type: property
interface: IMessageBarDefinition
member: ResponseBText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [ui]
readonly: false
---

# IMessageBarDefinition.ResponseBText

Gets or sets the text displayed on the second button or command link of this message bar.

## Signature

```csharp
System.String ResponseBText {get; set;}
```

## Return Value

Text displayed on second user response control; default is an empty string

## Remarks

This property must be set to a non-empty string if IMessageBarDefinition::ResponseBType is not swUserMessageBarResponseType_e.swUserMessageBarResponseType_None.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
