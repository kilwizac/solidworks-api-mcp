---
type: property
interface: ISldWorks
member: EnableBackgroundProcessing
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.EnableBackgroundProcessing

Gets or sets whether to enable background processing.

## Signature

```csharp
System.Boolean EnableBackgroundProcessing {get; set;}
```

## Return Value

True to enable background processing, false to not

## Remarks

SOLIDWORKS recommends that you only use this property with ISldWorks::IsBackgroundProcessingCompleted and IDrawingDoc::BackgroundProcessingOption when you can quickly open a drawing document via the user interface, but that same drawing takes significantly more time to open programmatically.

To more efficiently and programmatically open a drawing document that requires a lot of CPU time and no user input:
1. Set ISldWorks::EnableBackgroundProcessing to true.
2. Use ISldWorks Event BackgroundProcessingStartNotify to handle the background processing start event.
3. Open the drawing document by calling either ISldWorks::OpenDoc6 or ISldWorks::OpenDoc7.
4. Set IDrawingDoc::BackgroundProcessingOption to swBackgroundProcessOption_e.swBackgroundProcessing_DeferToApplication.
5. Call ISldWorks::IsBackgroundProcessingCompleted repeatedly, which polls the status of the open operation, to know when background processing ends.
6. Use ISldWorks Event BackgroundProcessingEndNotify to handle the background processing end event.
7. When the open operation is finished, set ISldWorks::EnableBackgroundProcessing to false.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Fire Notifications for Background Processing Events (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_for_Background_Processing_Events_Example_VB.htm)
- [Fire Notifications for Background Processing Events (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_for_Background_Processing_Events_Example_VBNET.htm)
- [Fire Notifications for Background Processing Events (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_for_Background_Processing_Events_Example_CSharp.htm)
